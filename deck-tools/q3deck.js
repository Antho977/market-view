// 2026 Q3 results peer comparison deck, Aalberts style
const pptxgen = require('pptxgenjs');
const fs = require('fs');
const SK = '/root/.claude/skills/synced/889f34c0-537b-48a8-a05c-316b06064732_c81989cc-ee10-4c49-87f7-1a0b0cda12e6/pptx';
const { applyTheme } = require(SK + '/scripts/apply_theme.js');
global.window = {}; require('./q3-data.js');
const Q = window.Q3, CO = Object.fromEntries(Q.companies.map(c => [c.id, c]));
const PX = JSON.parse(fs.readFileSync(__dirname + '/q3px.json'));
const OUT = process.argv[2] || __dirname + '/q3deck.pptx';
const LOGO = __dirname + '/logo_red_hi.png';

const RED = 'CE0E2D', INK = '262626', GREY = '7F7F7F', LGREY = 'BFBFBF', CARD = 'F2F2F2', TINT = 'FBE9EB', GREEN = '00875A', LINE = 'D9D9D9';
const THEME = { name: 'Aalberts Q3 peers', headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: { dk1: INK, lt1: 'FFFFFF', dk2: '595959', lt2: CARD, accent1: RED, accent2: 'C00000', accent3: LGREY, accent4: GREEN, accent5: '7F7F7F', accent6: 'FFC000', hlink: RED, folHlink: GREY } };
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' };
pres.title = '2026 Q3 results peer comparison'; pres.author = 'Aalberts HFC'; pres.company = 'Aalberts';
const C = pres.SchemeColor;
const FOOT = 'peer publication – 2026 Q3 results', MONTH = 'December 2026';
const logoW = 0.62, logoH = logoW * 260 / 196;
pres.defineSlideMaster({ title: 'COVER', background: { color: 'FFFFFF' }, objects: [
  { text: { text: 'Aalberts Internal', options: { x: 11.3, y: 0.08, w: 1.9, h: 0.25, fontSize: 10, color: GREY, align: 'right', margin: 0 } } },
  { image: { path: LOGO, x: 11.75, y: 0.75, w: 1.3, h: 1.3 * 260 / 196 } },
  { placeholder: { options: { name: 'title', type: 'title', x: 6.65, y: 4.35, w: 6.4, h: 1.1, fontSize: 30, bold: true, color: C.accent1, align: 'left', valign: 'bottom', margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'body', type: 'body', x: 6.65, y: 5.6, w: 6.0, h: 0.8, fontSize: 18, color: C.text2, align: 'left', valign: 'top', margin: 0 }, text: '' } },
] });
pres.defineSlideMaster({ title: 'CONTENT', background: { color: 'FFFFFF' }, objects: [
  { text: { text: 'Aalberts Internal', options: { x: 11.3, y: 0.08, w: 1.9, h: 0.25, fontSize: 10, color: GREY, align: 'right', margin: 0 } } },
  { image: { path: LOGO, x: 12.45, y: 0.33, w: logoW * 0.85, h: logoH * 0.85 } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 0.38, w: 10.5, h: 0.5, fontSize: 24, color: C.accent1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  { line: { x: 0.8, y: 0.98, w: 10.2, h: 0, line: { color: RED, width: 0.75 } } },
  { text: { text: MONTH, options: { x: 0.85, y: 7.0, w: 3, h: 0.3, fontSize: 13, color: RED, margin: 0 } } },
  { text: { text: FOOT, options: { x: 4.17, y: 7.0, w: 5, h: 0.3, fontSize: 13, color: RED, align: 'center', margin: 0 } } },
], slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 13, color: RED, align: 'right' } });

const pct = v => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(1) + '%';
const bp = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v) + ' bps';
const col = v => v == null ? GREY : v > 0 ? GREEN : v < 0 ? RED : INK;
const median = a => { const b = a.filter(v => v != null).sort((x, y) => x - y), m = b.length >> 1; return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : null; };
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd = s => +s.slice(8) + ' ' + MON[+s.slice(5, 7) - 1];
// margin measure codes for footnotes
const MC = { 'EBITA margin': 'a', 'EBITDA margin': 'b', 'EBIT margin': 'c', 'Comparable EBIT margin': 'c', 'Operating margin': 'd', 'Adj. operating margin': 'e', 'Op. EBITA margin': 'a', 'Adj. EBITA margin': 'a', 'Segment margin': 'f', 'Gross margin': 'g', 'Non-GAAP op. margin': 'h' };
const LEGEND = 'margin: a EBITA, b EBITDA, c EBIT, d operating, e adjusted operating, f segment, g gross, h non-GAAP operating. ≈ computed from reported figures.';

// short outlook and comment per company (from the official releases in the dashboard)
const T = {
  'aalb-ams': ['FY: improved organic growth and EBITA margin', 'margin up in all three segments'],
  'gebn-swx': ['+5–6% lc growth, EBITDA% ~ prior year', '9M; buyback CHF 269m'],
  'gf-swx': ['mid-single-digit organic; EBITDA 14–16%', 'H1 only; Casting sold'],
  'imi-lon': ['adj. EPS 137–143p; MSD organic', 'PA orders +19%'],
  'bean-swx': ['EBIT margin > 20%; slower H2', 'H1 only; data centres'],
  'mli-us': ['no guidance', 'copper-driven; op. income +2%'],
  'wts-us': ['sales +17–18%, organic +11–12%', 'data-centre demand'],
  'rwc-asx': ['n/a (Brookfield takeover)', 'FY to June; delisted'],
  'atco-a-ome': ['no guidance', 'record orders, +29%'],
  'hon-us': ['sales $20.0–20.1bn, organic +4–5%', 'first quarter post spin-off'],
  'boy-lon': ['n/a (Veritas offer 940p)', 'H1 only; offer closes Q1 27'],
  'fr-par': ['sales €20–21bn, margin 4.7–5.3%', 'sales only; weak auto market'],
  'indt-ome': ['no guidance', 'orders +16%; 10 deals YTD'],
  'abbn-swx': ['low-teens growth; margin ≥ +270 bps', 'record orders, +40%'],
  'tweka-ams': ['organic growth in sales and adj. EBITA', 'Electrification +46.5%'],
  'oerl-swx': ['MSD growth; op. EBITDA 18.5–19.5%', 'orders +15% cFX'],
  'lr-par': ['organic +11–13%; total +20–22% excl. FX', '9M; 7 acquisitions'],
  'mksi-us': ['Q4 revenue $1,490m ± 40m', 'record net income'],
  'e28-ses': ['2H revenue higher; FY > FY25', 'H1 only; profit below plan'],
  'uctt-us': ['see Q4 outlook in release', 'record revenue'],
  'vacn-swx': ['Q4 CHF 420–450m; 2027 > CHF 1.5–1.7bn', 'orders +193%'],
  'besi-ams': ['Q4 revenue flat ±5%', 'Q4 deliveries moved to 2027'],
  'lrcx-us': ['Dec qtr $8.60bn ± 0.4bn', 'op. margin > 40%, a first'],
  'amat-us': ['next qtr Semi Systems ~$8.7bn', 'record revenue and margin'],
  'klac-us': ['next qtr $4.7bn ± 0.2bn', 'above guidance mid'],
  'asml-ams': ['FY €44–45bn; Q4 €14.2–15.2bn', 'record sales; supply tight'],
};
const STAT = { raised: ['▲ raised', GREEN], confirmed: ['► confirmed', '595959'], lowered: ['▼ lowered', RED], new: ['● new', '595959'], none: ['–', GREY] };
// Aalberts segment figures: Q3 2026 organic growth per segment (internal segment reporting; Semicon also in the Q3 release)
const AAL_SEG = { Building: 9.3, Industry: 8.6, Semicon: 34.1 };

const fo = (o) => Object.assign({ fontSize: 10, color: INK, valign: 'middle', margin: [0.02, 0.05, 0.02, 0.05], border: [{ type: 'none' }, { type: 'none' }, { pt: 0.5, color: LINE }, { type: 'none' }] }, o);
const HDR = ['Company', 'Report (date)', 'Growth Q3 ’26', 'Margin [Δ y/y]', 'FY ’26 outlook', 'Share price\n+7 days', 'Comments'];
const W = [1.5, 1.4, 1.1, 1.5, 3.2, 1.0, 2.05];

function row(c, opts = {}) {
  const fill = opts.fill ? { fill: { color: opts.fill } } : {};
  const b = opts.bold || false;
  const g = c.org != null ? c.org : c.revChg, gl = c.org != null ? 'org. ' : 'net ';
  const m = c.mgn != null ? [{ text: c.mgn.toFixed(1) + '%' + ((c.dv || []).includes('mgn') ? '≈' : ''), options: { bold: b } }, { text: MC[c.mgnLbl] || '', options: { superscript: true, color: GREY } },
    { text: c.mgnChg != null ? ' [' + bp(c.mgnChg) + ']' : c.mgnTxt ? ' [' + c.mgnTxt + ']' : '', options: { color: col(c.mgnChg != null ? c.mgnChg : c.mgnTxt ? 1 : null), fontSize: 9.5 } }] : [{ text: '–', options: { color: GREY } }];
  const st = STAT[(c.guid && c.guid.s) || 'none'], t = T[c.id];
  const px = PX[c.id];
  return [
    { text: c.self ? 'Aalberts' : c.name, options: fo({ bold: true, ...fill }) },
    { text: [{ text: c.report.replace(/ results$/, '').replace(/^Q3 2026 (trading update|market update|interim report)$/, 'Q3 $1'), options: { breakLine: true, color: c.q ? INK : 'C0504D' } }, { text: fd(c.date), options: { fontSize: 9, color: GREY } }], options: fo({ fontSize: 9.5, ...fill }) },
    { text: g == null ? [{ text: '–', options: { color: GREY } }] : [{ text: gl, options: { color: GREY, fontSize: 9 } }, { text: pct(g) + ((c.dv || []).includes('revChg') && c.org == null ? '≈' : ''), options: { color: col(g), bold: true } }], options: fo({ align: 'right', ...fill }) },
    { text: m, options: fo({ align: 'right', ...fill }) },
    { text: [{ text: st[0] + '  ', options: { color: st[1], bold: true, fontSize: 9 } }, { text: t[0], options: { fontSize: 9.5 } }], options: fo(fill) },
    { text: px == null ? '–' : pct(px), options: fo({ align: 'right', color: col(px), bold: true, ...fill }) },
    { text: t[1], options: fo({ fontSize: 9.5, color: '595959', ...fill }) },
  ];
}
function segRow(seg) {
  const f = { fill: { color: CARD } };
  return [
    { text: `Aalberts ${seg.toLowerCase()} segment`, options: fo({ bold: true, ...f }) },
    { text: 'Q3 2026', options: fo({ fontSize: 9.5, ...f }) },
    { text: [{ text: 'org. ', options: { color: GREY, fontSize: 9 } }, { text: pct(AAL_SEG[seg]), options: { color: GREEN, bold: true } }], options: fo({ align: 'right', ...f }) },
    { text: seg === 'Semicon' ? '15.5% EBITA' : '', options: fo({ align: 'right', ...f }) },
    { text: '', options: fo(f) }, { text: '', options: fo(f) },
    { text: seg === 'Semicon' ? 'AI-driven demand' : seg === 'Building' ? 'mixed performance' : 'good margin, mix', options: fo({ fontSize: 9.5, color: '595959', ...f }) },
  ];
}

// ---------- cover ----------
let s = pres.addSlide({ masterName: 'COVER' });
s.addText('2026 Q3 results\npeer comparison', { placeholder: 'title' });
s.addText('Group strategy · December 2026', { placeholder: 'body' });

// ---------- at a glance ----------
s = pres.addSlide({ masterName: 'CONTENT' });
s.addText([{ text: 'performance 2026 Q3 | ', options: { bold: true } }, { text: 'at a glance' }], { placeholder: 'title' });
const A = CO['aalb-ams'];
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 1.2, w: 11.75, h: 0.75, rectRadius: 0.08, fill: { color: TINT }, line: { type: 'none' }, objectName: 'Key message' });
s.addText([{ text: 'Aalberts +13.0% organic growth in Q3, ', options: { bold: true, color: RED } }, { text: 'EBITA margin 13.8%, improved in all three segments. Peers mostly grew too: 7 of 25 raised their full-year guidance, led by Semicon and data-centre exposure.' }],
  { x: 1.0, y: 1.2, w: 11.4, h: 0.75, fontSize: 14, color: INK, valign: 'middle', margin: 0, isTextBox: true });
const segs = ['Building', 'Industry', 'Semicon'];
segs.forEach((seg, k) => {
  const ids = Q.segments[seg].filter(id => id !== 'aalb-ams'), peers = ids.map(id => CO[id]);
  const gr = c => c.org != null ? c.org : c.revChg;
  const g = peers.map(gr).filter(v => v != null), med = median(g);
  const all = g.concat([AAL_SEG[seg]]).sort((a, b) => b - a), rk = all.indexOf(AAL_SEG[seg]) + 1;
  const up = peers.filter(c => c.guid && c.guid.s === 'raised').map(c => c.name);
  const pxm = median(ids.map(id => PX[id]));
  const x = 0.8 + k * 4.0, y = 2.25, w = 3.75;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 4.4, rectRadius: 0.06, fill: { color: CARD }, line: { type: 'none' }, objectName: seg + ' card' });
  s.addText(seg, { x: x + 0.25, y: y + 0.18, w: w - 0.5, h: 0.4, fontSize: 18, bold: true, color: RED, margin: 0, isTextBox: true });
  s.addText(pct(AAL_SEG[seg]), { x: x + 0.25, y: y + 0.65, w: w - 0.5, h: 0.75, fontSize: 40, bold: true, color: INK, margin: 0, isTextBox: true });
  s.addText(`Aalberts ${seg.toLowerCase()} organic growth Q3`, { x: x + 0.25, y: y + 1.38, w: w - 0.5, h: 0.3, fontSize: 11, color: GREY, margin: 0, isTextBox: true });
  const lines = [
    ['Rank on growth', `${rk} of ${all.length}`],
    ['Peer median growth', pct(med)],
    ['Peers raising guidance', String(up.length)],
    ['Median share price 7 days post results', pct(pxm)],
  ];
  lines.forEach(([l, v], i) => {
    const yy = y + 1.9 + i * 0.5;
    s.addShape(pres.shapes.LINE, { x: x + 0.25, y: yy, w: w - 0.5, h: 0, line: { color: LINE, width: 0.75 } });
    s.addText(l, { x: x + 0.25, y: yy + 0.04, w: w - 1.4, h: 0.42, fontSize: 11, color: '595959', valign: 'middle', margin: 0, isTextBox: true });
    s.addText(v, { x: x + w - 1.25, y: yy + 0.04, w: 1.0, h: 0.42, fontSize: 14, bold: true, color: INK, align: 'right', valign: 'middle', margin: 0, isTextBox: true });
  });
  s.addText(up.length ? 'Raised: ' + up.join(', ') : 'No peer raised guidance', { x: x + 0.25, y: y + 3.95, w: w - 0.5, h: 0.35, fontSize: 10, color: GREEN, italic: false, margin: 0, isTextBox: true });
});
s.addText('Growth: organic where published, otherwise net revenue growth; latest report (H1 or 9M where no Q3 is published). Aalberts segment growth: internal segment reporting (Semicon also in the Q3 release). Share price: close before publication vs close 7 days later, local currency (Nasdaq).',
  { x: 0.8, y: 6.7, w: 11.75, h: 0.28, fontSize: 9, italic: true, color: GREY, margin: 0, isTextBox: true });
s.addNotes('Sources: official company releases (links in the Q3 results peer comparison dashboard), Nasdaq daily closes, Aalberts internal segment reporting.');

// ---------- tables ----------
const KM = {
  Building: 'Aalberts building +9.3% organic, 4th of 8, above the peer median (+5.7%); data centres drive Belimo and Watts, copper drives Mueller',
  Industry: 'Aalberts industry +8.6% organic, below the peer median (+10.0%); record orders at ABB and Atlas Copco; only Valeo declines',
  Semicon: 'AI demand lifts the segment: Aalberts semicon +34.1% organic, most peers +29% to +114% (net); 5 of 9 shares fell after results',
};
segs.forEach(seg => {
  const sl = pres.addSlide({ masterName: 'CONTENT' });
  sl.addText([{ text: 'performance 2026 Q3 | ', options: { bold: true } }, { text: `${seg.toLowerCase()} peers` }], { placeholder: 'title' });
  sl.addText(KM[seg], { x: 0.8, y: 1.1, w: 11.75, h: 0.4, fontSize: 12, bold: true, color: INK, valign: 'middle', margin: 0, isTextBox: true });
  const hdr = HDR.map((h, i) => ({ text: h, options: { bold: true, fontSize: 10, color: RED, align: i >= 2 && i <= 3 || i === 5 ? 'right' : 'left', valign: 'bottom', margin: [0.03, 0.06, 0.05, 0.06], border: [{ type: 'none' }, { type: 'none' }, { pt: 1.25, color: RED }, { type: 'none' }] } }));
  const peers = Q.segments[seg].filter(id => id !== 'aalb-ams').map(id => CO[id]).sort((a, b) => ((b.org ?? b.revChg) ?? -999) - ((a.org ?? a.revChg) ?? -999));
  const rows = [hdr, row(A, { fill: TINT, bold: true }), segRow(seg), ...peers.map(c => row(c))];
  const rh = seg === 'Building' ? 0.44 : 0.37;
  sl.addTable(rows, { x: 0.8, y: 1.55, w: W.reduce((a, b) => a + b), colW: W, rowH: [0.42, ...Array(rows.length - 1).fill(rh)], fontFace: 'Arial', objectName: seg + ' peer table' });
  sl.addText([{ text: 'Source: company publications (official releases), Nasdaq, Aalberts segment results: internal reporting. ', options: { bold: true } },
    { text: 'org. = organic growth as each company defines it; net = reported revenue growth. Red report = no Q3 published, latest report shown. Outlook: ▲ raised, ► confirmed, ● new quarter guide. Share price: close before publication vs 7 days later. ' + LEGEND }],
    { x: 0.8, y: 6.55, w: 11.75, h: 0.4, fontSize: 8.5, color: GREY, valign: 'top', margin: 0, isTextBox: true });
  sl.addNotes('Sources per company:\n' + Q.segments[seg].map(id => `${CO[id].name}: ${CO[id].src.map(x => x[1]).join(' ; ')}`).join('\n'));
});

pres.writeFile({ fileName: OUT }).then(() => applyTheme(OUT, THEME)).then(() => console.log('ok', OUT));
