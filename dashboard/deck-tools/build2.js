const pptxgen = require('pptxgenjs');
const fs = require('fs');
const SK = '/root/.claude/skills/synced/889f34c0-537b-48a8-a05c-316b06064732_c81989cc-ee10-4c49-87f7-1a0b0cda12e6/pptx';
const { applyTheme } = require(SK + '/scripts/apply_theme.js');
const D = JSON.parse(fs.readFileSync(__dirname + '/data.json'));
const OUT = process.argv[2] || '/home/user/IR_share_price_development_December_2026.pptx';
const LOGO = __dirname + '/logo_red_hi.png'; // 196 x 260

const RED = 'CE0E2D', DRED = 'C00000', INK = '262626', GREY = '7F7F7F', LGREY = 'A6A6A6', CARD = 'F2F2F2', RULE = 'D9D9D9', GREEN = '00A651';
const THEME = { name: 'Aalberts Market View', headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: { dk1: INK, lt1: 'FFFFFF', dk2: '595959', lt2: CARD, accent1: RED, accent2: DRED, accent3: LGREY, accent4: '0070C0', accent5: '92D050', accent6: 'FFC000', hlink: RED, folHlink: GREY } };

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' };
pres.title = 'IR share price development'; pres.author = 'Aalberts HFC'; pres.company = 'Aalberts';
const C = pres.SchemeColor;
const MONTH = 'December 2026', FOOT = 'Aalberts - share price development';

// ---------- layouts ----------
const logoW = 0.62, logoH = logoW * 260 / 196;
pres.defineSlideMaster({ title: 'COVER', background: { color: 'FFFFFF' }, objects: [
  { text: { text: 'Aalberts Internal', options: { x: 11.3, y: 0.08, w: 1.9, h: 0.25, fontSize: 10, color: GREY, align: 'right', margin: 0 } } },
  { image: { path: LOGO, x: 11.75, y: 0.75, w: 1.3, h: 1.3 * 260 / 196 } },
  { placeholder: { options: { name: 'title', type: 'title', x: 6.65, y: 4.55, w: 6.4, h: 0.9, fontSize: 30, color: C.accent1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'body', type: 'body', x: 6.65, y: 5.9, w: 6.0, h: 0.5, fontSize: 18, color: C.text2, align: 'left', margin: 0 }, text: '' } },
] });
pres.defineSlideMaster({ title: 'CONTENT', background: { color: 'FFFFFF' }, objects: [
  { text: { text: 'Aalberts Internal', options: { x: 11.3, y: 0.08, w: 1.9, h: 0.25, fontSize: 10, color: GREY, align: 'right', margin: 0 } } },
  { image: { path: LOGO, x: 12.45, y: 0.33, w: logoW * 0.85, h: logoH * 0.85 } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 0.38, w: 10.5, h: 0.5, fontSize: 24, color: C.accent1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  { line: { x: 0.8, y: 0.98, w: 10.2, h: 0, line: { color: RED, width: 0.75 } } },
  { text: { text: MONTH, options: { x: 0.85, y: 7.0, w: 3, h: 0.3, fontSize: 13, color: RED, margin: 0 } } },
  { text: { text: FOOT, options: { x: 4.67, y: 7.0, w: 4, h: 0.3, fontSize: 13, color: RED, align: 'center', margin: 0 } } },
], slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 13, color: RED, align: 'right' } });

// ---------- helpers ----------
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dlab = s => s.slice(8, 10) + '-' + MON[+s.slice(5, 7) - 1] + '-' + s.slice(2, 4);
const fmtD = s => +s.slice(8, 10) + ' ' + MON[+s.slice(5, 7) - 1] + ' ' + s.slice(0, 4);
const fmtDs = s => +s.slice(8, 10) + ' ' + MON[+s.slice(5, 7) - 1];
const asOf = fmtD(D.last);
function title(slide, bold, light) {
  slide.addText([{ text: bold + ' | ', options: { bold: true } }, { text: light }], { placeholder: 'title' });
}
function card(slide, x, y, w, h, label, name) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: CARD }, line: { type: 'none' },
    shadow: { type: 'outer', color: '000000', opacity: 0.25, blur: 4, offset: 2, angle: 45 }, objectName: name + ' card' });
  if (label) {
    const pw = Math.min(w * (label.length > 20 ? 0.78 : 0.62), 4.6);
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + (w - pw) / 2, y: y + 0.17, w: pw, h: 0.33, rectRadius: 0.06, fill: { color: DRED }, line: { type: 'none' }, objectName: name + ' header' });
    slide.addText(label, { x: x + (w - pw) / 2, y: y + 0.17, w: pw, h: 0.33, fontSize: label.length > 20 ? 13 : 15, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: name + ' header text' });
  }
}
function src(slide, t) { slide.addText(t, { x: 0.85, y: 6.68, w: 10, h: 0.25, fontSize: 11, color: INK, margin: 0, isTextBox: true, objectName: 'Source' }); }
function niceRange(vals, ticks = 6) {
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const raw = (hi - lo) / ticks, steps = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200];
  const step = steps.find(s => s >= raw) || 200;
  lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
  if (lo === Math.min(...vals)) lo -= step; if (hi === Math.max(...vals)) hi += step;
  return { lo, hi, step };
}

// ---------- peer configuration (short label, colour), in legend order ----------
const SEGCFG = {
  Building: [['aalb-ams','AALB',RED],['gebn-swx','GEBN','262626'],['gf-swx','GF','A6A6A6'],['imi-lon','IMI','1A8AC6'],['bean-swx','BEAN','E6B0AA'],['mli-us','MLI','A0468E'],['wts-us','WATT','7F2A2A'],['rwc-asx','RWC','FFC000'],['aex','AEX','92D050']],
  Industry: [['aalb-ams','AALB',RED],['boy-lon','BOY','404040'],['oerl-swx','OERL','BFBFBF'],['abbn-swx','ABB','0070C0'],['tweka-ams','TKH','00B0F0'],['fr-par','FR','A0468E'],['atco-a-ome','ATCO','3BB49C'],['hon-us','HON','FFC000'],['indt-ome','INDT','002060'],['lr-par','LGD','D9532B'],['aex','AEX','92D050']],
  Semicon: [['aalb-ams','AALB',RED],['mksi-us','MKS','A6A6A6'],['e28-ses','FREN','0070C0'],['uctt-us','UCT','00B0F0'],['vacn-swx','VAC','A0468E'],['besi-ams','BESI','404040'],['lrcx-us','LAM','D9532B'],['amat-us','AMAT','3BB49C'],['klac-us','KLA','FFC000'],['asml-ams','ASML','002060'],['aex','AEX','92D050']],
};
const NAME = { 'aex': 'Amsterdam Main index', 'mksi-us': 'MKS Instruments', 'e28-ses': 'Frencken', 'uctt-us': 'UCT (Ultra Clean)', 'vacn-swx': 'VAT Valves', 'bean-swx': 'Belimo', 'rwc-asx': 'Reliance Worldwide', 'mli-us': 'Mueller', 'wts-us': 'Watts Water', 'oerl-swx': 'Oerlikon', 'tweka-ams': 'TKH', 'besi-ams': 'BE Semiconductor', 'gf-swx': 'Georg Fischer', 'gebn-swx': 'Geberit', 'hon-us': 'Honeywell', 'klac-us': 'KLA', 'asml-ams': 'ASML', 'imi-lon': 'IMI PLC' };
const nm = id => NAME[id] || D.companies[id].name;

// peer line chart with end-of-line boxes and legend
function peerCard(slide, seg, x, y, w, h, set) {
  const cfg = SEGCFG[seg];
  card(slide, x, y, w, h, seg, seg);
  const cx = x + 0.08, cy = y + 0.56, cw = w - 0.16, ch = 2.7;
  const L = { x: 0.13, y: 0.03, w: 0.70, h: 0.70 };
  const monthly = set.dates.length > 60;
  const labels = monthly ? set.dates.map((d, i) => { const day = +d.slice(8, 10); const prev = i ? +set.dates[i - 1].slice(8, 10) : 0; const m = d.slice(5, 7) !== (i ? set.dates[i - 1].slice(5, 7) : ''); return i === 0 || (day >= 3 && (prev < 3 || m)) ? dlab(d) : ''; }) : set.dates.map(dlab);
  const all = cfg.flatMap(([id]) => set.series[id]);
  const R = niceRange(all, 6);
  // draw peers first, AEX, then Aalberts on top (one line group each so Aalberts can be thicker)
  const order = [...cfg.filter(c => c[0] !== 'aalb-ams' && c[0] !== 'aex'), cfg.find(c => c[0] === 'aex'), cfg[0]];
  const peers = order.slice(0, -2), aex = order[order.length - 2], aal = order[order.length - 1];
  const mk = list => list.map(([id, s]) => ({ name: s, labels, values: set.series[id] }));
  const freq = monthly ? 1 : 2;
  slide.addChart([
    { type: pres.charts.LINE, data: mk(peers), options: { chartColors: peers.map(c => c[2]), lineSize: 1.25, lineDataSymbol: 'none' } },
    { type: pres.charts.LINE, data: mk([aex]), options: { chartColors: [aex[2]], lineSize: 1.5, lineDataSymbol: 'none' } },
    { type: pres.charts.LINE, data: mk([aal]), options: { chartColors: [aal[2]], lineSize: 2.25, lineDataSymbol: 'none' } },
  ], { x: cx, y: cy, w: cw, h: ch, layout: L, objectName: seg + ' share price chart', showLegend: false,
    valAxisMinVal: R.lo, valAxisMaxVal: R.hi, valAxisMajorUnit: R.step, valAxisLabelColor: LGREY, valAxisLabelFontSize: 8, valAxisLabelFontFace: '+mn-lt', valAxisLineShow: false,
    valGridLine: { color: 'E0E0E0', size: 0.5 }, catGridLine: { style: 'none' },
    catAxisLabelColor: LGREY, catAxisLabelFontSize: 8, catAxisLabelFontFace: '+mn-lt', catAxisLabelRotate: -45, catAxisLabelFrequency: freq, catAxisLineColor: 'D9D9D9', catAxisMajorTickMark: 'none' });
  // end boxes
  const top = cy + ch * L.y, ph = ch * L.h, bh = 0.165, gap = 0.02;
  const yOf = v => top + ph * (R.hi - v) / (R.hi - R.lo);
  const ends = cfg.map(([id, s, col]) => ({ s, col, v: set.series[id][set.series[id].length - 1] })).sort((a, b) => b.v - a.v);
  ends.forEach(e => e.y = yOf(e.v) - bh / 2);
  for (let i = 1; i < ends.length; i++) ends[i].y = Math.max(ends[i].y, ends[i - 1].y + bh + gap);
  const maxY = top + ph - bh / 2;
  if (ends[ends.length - 1].y > maxY) { ends[ends.length - 1].y = maxY; for (let i = ends.length - 2; i >= 0; i--) ends[i].y = Math.min(ends[i].y, ends[i + 1].y - bh - gap); }
  const bx = cx + cw * (L.x + L.w) + 0.05, bw = 0.46;
  ends.forEach(e => {
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: e.y, w: bw, h: bh, rectRadius: 0.05, fill: { color: e.col }, line: { type: 'none' }, objectName: seg + ' end label ' + e.s });
    slide.addText(e.s, { x: bx, y: e.y, w: bw, h: bh, fontSize: 7, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: seg + ' end label text ' + e.s });
  });
  // legend
  const ly = cy + ch + 0.06, lh = y + h - ly - 0.12, lx = x + 0.3, lw = w - 0.6;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: ly, w: lw, h: lh, rectRadius: 0.1, fill: { color: 'FFFFFF' }, line: { type: 'none' }, objectName: seg + ' legend box' });
  const rh = 0.142, sep = 0.06;
  let ry = ly + 0.08;
  cfg.forEach(([id, s, col], i) => {
    if (i === 1 || id === 'aex') ry += sep;
    const isIx = id === 'aex';
    slide.addShape(pres.shapes.OVAL, { x: lx + 0.18, y: ry + 0.02, w: 0.115, h: 0.115, fill: { color: isIx ? 'EAF5DC' : col }, line: isIx ? { color: col, width: 1 } : { type: 'none' }, objectName: seg + ' legend dot ' + s });
    slide.addText(D.companies[id].code, { x: lx + 0.42, y: ry, w: 1.25, h: rh, fontSize: 8.5, color: INK, margin: 0, valign: 'middle', isTextBox: true, objectName: seg + ' legend code ' + s });
    slide.addText('- ' + nm(id), { x: lx + 1.7, y: ry, w: lw - 1.75, h: rh, fontSize: 8.5, color: INK, margin: 0, valign: 'middle', isTextBox: true, objectName: seg + ' legend name ' + s });
    ry += rh;
  });
}

// ---------- 1. cover ----------
pres.addSection({ title: 'Cover' });
let s = pres.addSlide({ masterName: 'COVER', sectionTitle: 'Cover' });
s.addShape(pres.shapes.CUSTOM_GEOMETRY, { x: 0, y: 0, w: 9.9, h: 7.5, fill: { color: RED }, line: { type: 'none' }, objectName: 'Cover shape',
  points: [{ x: 0, y: 0 }, { x: 9.9, y: 0 }, { x: 6.64, y: 4.44 }, { x: 5.86, y: 4.44 }, { x: 4.58, y: 5.52 }, { x: 5.89, y: 5.52 }, { x: 4.58, y: 7.5 }, { x: 0, y: 7.5 }, { close: true }] });
s.addText('IR share price development', { placeholder: 'title' });
s.addText(MONTH, { placeholder: 'body' });
s.addNotes("Présentation Market View : évolution du cours d'Aalberts, valorisation EV/EBITDA et comparaison avec les pairs cotés sur trois segments (Building, Industry, Semicon). Données au " + asOf + ".");

// ---------- 2. price & volume + EV/EBITDA ----------
pres.addSection({ title: 'Aalberts' });
s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: 'Aalberts' });
title(s, 'Share price development', 'Last twelve months');
const CY = 1.3, CH = 5.25;
card(s, 0.75, CY, 5.85, CH, 'Stock price development – price & volume', 'Price and volume');
card(s, 6.95, CY, 5.85, CH, 'EV/EBITDA - 2016-2026', 'EV/EBITDA');
const rows = D.aalb, pl = rows.map((r, i) => { const d = r[0], day = +d.slice(8, 10), prev = i ? +rows[i - 1][0].slice(8, 10) : 0, m = i && d.slice(5, 7) !== rows[i - 1][0].slice(5, 7); return i === 0 || (day >= 3 && (prev < 3 || m)) ? dlab(d) : ''; });
s.addChart([
  { type: pres.charts.BAR, data: [{ name: 'Volume (shares)', labels: pl, values: rows.map(r => r[2]) }], options: { chartColors: [LGREY], barGapWidthPct: 60, secondaryValAxis: true, secondaryCatAxis: true } },
  { type: pres.charts.LINE, data: [{ name: 'Share price (EUR)', labels: pl, values: rows.map(r => r[1]) }], options: { chartColors: [DRED], lineSize: 2, lineDataSymbol: 'none' } },
], { x: 0.85, y: CY + 0.6, w: 5.65, h: 4.55, objectName: 'Price and volume chart', showLegend: false,
  valAxes: [
    { valAxisLabelColor: LGREY, valAxisLabelFontSize: 10, valAxisLabelFontFace: '+mn-lt', valAxisMinVal: 20, valAxisMaxVal: 50, valAxisMajorUnit: 5, valGridLine: { color: 'E0E0E0', size: 0.5 }, valAxisLineShow: false },
    { valAxisLabelColor: LGREY, valAxisLabelFontSize: 10, valAxisLabelFontFace: '+mn-lt', valAxisLabelFormatCode: '0', valAxisMinVal: 0, valAxisMaxVal: 1400000, valAxisMajorUnit: 200000, valGridLine: { style: 'none' }, valAxisLineShow: false },
  ],
  catAxes: [ { catAxisLabelColor: LGREY, catAxisLabelFontSize: 9, catAxisLabelFontFace: '+mn-lt', catAxisLabelRotate: -45, catAxisLabelFrequency: 1, catAxisLineColor: 'D9D9D9', catAxisMajorTickMark: 'none' }, { catAxisHidden: true } ] });
// EV/EBITDA
const ev = D.ev, evAvg = ev.reduce((a, r) => a + r.m, 0) / ev.length, cur = ev[ev.length - 1];
s.addText('EV/EBITDA Aalberts', { x: 7.25, y: CY + 0.68, w: 4, h: 0.4, fontSize: 18, color: DRED, margin: 0, isTextBox: true, objectName: 'EV chart title' });
const ex = 7.05, ey = CY + 1.15, ew = 5.65, eh = 4.0, EL = { x: 0.11, y: 0.03, w: 0.86, h: 0.85 };
s.addChart([
  { type: pres.charts.LINE, data: [{ name: 'EV/EBITDA', labels: ev.map(r => r.label), values: ev.map(r => r.m) }], options: { chartColors: [DRED], lineSize: 2.75, lineDataSymbol: 'none', lineSmooth: true } },
  { type: pres.charts.LINE, data: [{ name: 'average', labels: ev.map(r => r.label), values: ev.map(() => +evAvg.toFixed(2)) }], options: { chartColors: ['A6A6A6'], lineSize: 2, lineDataSymbol: 'none', lineDash: 'dash' } },
], { x: ex, y: ey, w: ew, h: eh, layout: EL, objectName: 'EV/EBITDA chart', showLegend: false,
  valAxisMinVal: 4, valAxisMaxVal: 13, valAxisMajorUnit: 1, valAxisLabelFormatCode: '0.00', valAxisLabelColor: LGREY, valAxisLabelFontSize: 10, valAxisLabelFontFace: '+mn-lt', valAxisLineShow: false,
  valGridLine: { color: 'A6A6A6', size: 0.5, style: 'dash' }, catGridLine: { style: 'none' },
  catAxisLabelColor: LGREY, catAxisLabelFontSize: 10, catAxisLabelFontFace: '+mn-lt', catAxisLineShow: false, catAxisMajorTickMark: 'none' });
// callout on last point
const n = ev.length, ptop = ey + eh * EL.y, ph = eh * EL.h, pleft = ex + ew * EL.x, pw = ew * EL.w;
const lxp = pleft + pw * (n - 0.5) / n, lyp = ptop + ph * (13 - cur.m) / 9, ayp = ptop + ph * (13 - evAvg) / 9;
s.addShape(pres.shapes.LINE, { x: lxp, y: lyp - 0.62, w: 0, h: 0.6, line: { color: LGREY, width: 1.5 }, objectName: 'Callout leader' });
s.addShape(pres.shapes.RECTANGLE, { x: lxp - 0.33, y: lyp - 0.92, w: 0.62, h: 0.3, fill: { color: 'FFFFFF' }, line: { color: LGREY, width: 0.75 }, objectName: 'Callout box' });
s.addText(cur.m.toFixed(2), { x: lxp - 0.33, y: lyp - 0.92, w: 0.62, h: 0.3, fontSize: 13, color: INK, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'Callout value' });
s.addText('average', { x: lxp - 1.15, y: ayp + 0.03, w: 0.75, h: 0.22, fontSize: 10, color: INK, align: 'right', margin: 0, isTextBox: true, objectName: 'Average label' });
src(s, `Source: Nasdaq – ${asOf}; EV/EBITDA workbook – FY2026: EV ${cur.ev.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}, EBITDA ${cur.ebitda.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}; average FY2016–2026 ${evAvg.toFixed(2)}`);
s.addNotes("À gauche : cours d'Aalberts (ligne rouge, axe de gauche en euros) et volume quotidien en nombre de titres (barres grises, axe de droite). Le cours passe de 27,32 € à 41,50 € sur 12 mois, avec un plus haut à 45,08 € le 7 août 2026. À droite : EV/EBITDA de 2016 à 2026 ; 9,03x en 2026, sous la moyenne (9,36x sur 2016-2026).");

// ---------- 3 & 4. peer comparison ----------
pres.addSection({ title: 'Peer comparison' });
const segs = ['Building', 'Industry', 'Semicon'];
[['Last twelve months peer comparison', D.daily, `Source: Nasdaq – ${asOf}. Daily close in local currency, indexed to 100 on ${fmtD(D.daily.dates[0])}`],
 ['30 days peer comparison', D.m1, `Source: Nasdaq – ${asOf}. Daily close in local currency, indexed to 100 on ${fmtD(D.m1.dates[0])}`]].forEach(([sub, set, source], k) => {
  s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: 'Peer comparison' });
  title(s, 'Share price development', sub);
  segs.forEach((sg, i) => peerCard(s, sg, 0.6 + i * 4.1, 1.22, 3.9, 5.38, set));
  src(s, source);
  s.addNotes(k === 0
    ? "Comparaison sur 12 mois (base 100 au 3 décembre 2025). Aalberts finit à 152, premier en Building et Semicon, deuxième en Industry derrière Oerlikon. Les étiquettes à droite donnent l'ordre des courbes à la dernière date."
    : "Comparaison sur 30 jours (base 100 au 3 novembre 2026). Aalberts recule légèrement (-2 %) ; les valeurs semi-conducteurs continuent de baisser, tandis que plusieurs pairs Building et Industry rebondissent.");
});

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log('ok', OUT); })();
