// One-pager: peer analysis by segment (12 months), Aalberts style.
const pptxgen = require('pptxgenjs');
const fs = require('fs');
const SK = '/root/.claude/skills/synced/889f34c0-537b-48a8-a05c-316b06064732_c81989cc-ee10-4c49-87f7-1a0b0cda12e6/pptx';
const { applyTheme } = require(SK + '/scripts/apply_theme.js');
const D = JSON.parse(fs.readFileSync(__dirname + '/data.json'));
const OUT = process.argv[2] || '/home/user/Peer_analysis_by_segment_December_2026.pptx';
const LOGO = __dirname + '/logo_red_hi.png';

const RED = 'CE0E2D', DRED = 'C00000', INK = '262626', GREY = '7F7F7F', LGREY = 'A6A6A6', CARD = 'F2F2F2', GREEN = '00A651', AEXG = '92D050';
const THEME = { name: 'Aalberts Market View', headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: { dk1: INK, lt1: 'FFFFFF', dk2: '595959', lt2: CARD, accent1: RED, accent2: DRED, accent3: LGREY, accent4: '0070C0', accent5: AEXG, accent6: 'FFC000', hlink: RED, folHlink: GREY } };

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' };
pres.title = 'Peer analysis by segment'; pres.author = 'Aalberts HFC'; pres.company = 'Aalberts';
const C = pres.SchemeColor;
const logoW = 0.62, logoH = logoW * 260 / 196;
pres.defineSlideMaster({ title: 'CONTENT', background: { color: 'FFFFFF' }, objects: [
  { text: { text: 'Aalberts Internal', options: { x: 11.3, y: 0.08, w: 1.9, h: 0.25, fontSize: 10, color: GREY, align: 'right', margin: 0 } } },
  { image: { path: LOGO, x: 12.45, y: 0.33, w: logoW * 0.85, h: logoH * 0.85 } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 0.38, w: 10.5, h: 0.5, fontSize: 24, color: C.accent1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  { line: { x: 0.8, y: 0.98, w: 10.2, h: 0, line: { color: RED, width: 0.75 } } },
  { text: { text: 'December 2026', options: { x: 0.85, y: 7.0, w: 3, h: 0.3, fontSize: 13, color: RED, margin: 0 } } },
  { text: { text: 'Aalberts - peer analysis by segment', options: { x: 4.17, y: 7.0, w: 5, h: 0.3, fontSize: 13, color: RED, align: 'center', margin: 0 } } },
], slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 13, color: RED, align: 'right' } });

const SHORT = { 'aalb-ams': 'Aalberts', 'gebn-swx': 'Geberit', 'gf-swx': 'Georg Fischer', 'imi-lon': 'IMI', 'bean-swx': 'Belimo', 'mli-us': 'Mueller Ind.', 'wts-us': 'Watts Water', 'rwc-asx': 'Reliance WW', 'aex': 'AEX index',
  'atco-a-ome': 'Atlas Copco', 'hon-us': 'Honeywell', 'boy-lon': 'Bodycote', 'fr-par': 'Valeo', 'indt-ome': 'Indutrade', 'abbn-swx': 'ABB', 'tweka-ams': 'TKH Group', 'oerl-swx': 'Oerlikon', 'lr-par': 'Legrand',
  'mksi-us': 'MKS', 'e28-ses': 'Frencken', 'uctt-us': 'Ultra Clean', 'vacn-swx': 'VAT Group', 'besi-ams': 'BESI', 'lrcx-us': 'Lam Research', 'amat-us': 'Applied Mat.', 'klac-us': 'KLA', 'asml-ams': 'ASML' };
const perf = (seg, id) => D.segments[seg].find(r => r.id === id);
const pct = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + '%';
const rankOf = seg => { const l = D.segments[seg].filter(r => !r.index).sort((a, b) => b.all - a.all); return [l.findIndex(r => r.self) + 1, l.length]; };

// analysis (facts from company releases and press, see speaker notes)
const A = {
  Building: {
    top: [['wts-us', 'Record quarters (Q3 EPS +77%), outlook raised; acquisitions closed Nov 2025 (Haws, Superior Boiler, Saudi Cast) add 6–7% to sales.'],
          ['rwc-asx', 'Takeover: Brookfield agreed in Sep 2026 to buy 100% for US$3.38/share in cash (EV ~US$2.8bn); closing expected Q1 2027.']],
    low: [['gebn-swx', 'Weaker volumes and price normalisation; no European construction recovery expected in 2026.'],
          ['mli-us', 'Tariffs and lower copper/brass volumes; warned of no strong recovery in 2026 (shares −13% in Feb).']],
    note: 'Portfolio: GF sold Casting Solutions (Feb) and Precicast (Sep), now a pure flow-solutions player.' },
  Industry: {
    top: [['oerl-swx', 'Divestment: Barmag (man-made fibres) sold to Rieter, closed Feb 2026 (EV CHF 850m); CHF 0.65 special dividend; H1 beat, guidance raised.'],
          ['boy-lon', 'Apollo cash proposal at 885p in May 2026 (+19% on the day); Apollo did not make a firm offer (June), shares kept a re-rating.']],
    low: [['fr-par', 'Auto exposure: H1 sales −3%, Q3 −2.6% like-for-like with lower vehicle output; 2026 guidance only kept.'],
          ['lr-par', 'Lagged despite H1 sales +17% (data centres) and 7 bolt-on acquisitions in 2026; targets raised in July.']],
    note: '' },
  Semicon: {
    top: [['uctt-us', 'AI-driven equipment demand: Q2 revenue US$645m, back to GAAP profit; very volatile (−15.8% over the last month).'],
          ['mksi-us', 'Q3 semicon revenue +54% y-o-y; deleveraging continues (>US$1bn debt repaid since Feb 2024).']],
    low: [['besi-ams', 'Lagged despite hybrid-bonding orders doubling; Applied Materials raising its stake to ~20% (Oct 2026).'],
          ['e28-ses', 'H1 2026 EPS slightly down (4.50 vs 4.67 Sct); FY2026 expected above FY2025.']],
    note: 'Last month: 7 of 9 semicon peers fell 6–16% after the rally (MKS +8.8%); Aalberts −2.0%.' },
};

const s = pres.addSlide({ masterName: 'CONTENT' });
s.addText([{ text: 'Market overview | ', options: { bold: true } }, { text: 'peer analysis by segment, last 12 months' }], { placeholder: 'title' });

// key message strip
const aal = perf('Building', 'aalb-ams'), aex = perf('Building', 'aex');
const [rB, nB] = rankOf('Building'), [rI, nI] = rankOf('Industry'), [rS, nS] = rankOf('Semicon');
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 1.13, w: 11.75, h: 0.62, rectRadius: 0.08, fill: { color: 'FBE5E8' }, line: { type: 'none' }, objectName: 'Key message box' });
s.addText([
  { text: `Aalberts ${pct(aal.all)} over 12 months (AEX ${pct(aex.all)}): #${rB} of ${nB} in Building, #${rI} of ${nI} in Industry, #${rS} of ${nS} in Semicon.`, options: { bold: true, color: DRED, breakLine: true } },
  { text: 'Drivers: Q3 semicon revenue almost doubled (€201m, +34% organic, AI demand), Q3 EBITA margin 13.8%, €75m buyback done, Broen divested.', options: { color: INK } },
], { x: 0.95, y: 1.13, w: 11.5, h: 0.62, fontSize: 11, valign: 'middle', margin: 0, isTextBox: true, objectName: 'Key message' });

const segs = ['Building', 'Industry', 'Semicon'];
const W = 3.78, GAP = 0.205, Y = 1.9, H = 4.72;
segs.forEach((seg, k) => {
  const x = 0.8 + k * (W + GAP);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: Y, w: W, h: H, rectRadius: 0.12, fill: { color: CARD }, line: { type: 'none' },
    shadow: { type: 'outer', color: '000000', opacity: 0.25, blur: 4, offset: 2, angle: 45 }, objectName: seg + ' card' });
  const pw = 2.2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + (W - pw) / 2, y: Y + 0.14, w: pw, h: 0.33, rectRadius: 0.06, fill: { color: DRED }, line: { type: 'none' }, objectName: seg + ' header' });
  s.addText(seg, { x: x + (W - pw) / 2, y: Y + 0.14, w: pw, h: 0.33, fontSize: 15, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: seg + ' header text' });

  const rows = D.segments[seg].slice().sort((a, b) => b.all - a.all);
  const cols = rows.map(r => r.self ? RED : r.index ? AEXG : 'A6A6A6');
  s.addChart(pres.charts.BAR, [{ name: '12M', labels: rows.map(r => SHORT[r.id]), values: rows.map(r => +r.all.toFixed(1)) }], {
    x: x + 0.1, y: Y + 0.52, w: W - 0.2, h: 1.95, barDir: 'bar', chartColors: cols, barGapWidthPct: 35,
    catAxisOrientation: 'maxMin', catAxisLabelPos: 'low', valAxisMinVal: Math.min(0, Math.floor(Math.min(...rows.map(r => r.all)) / 5) * 5 - 10), catAxisLabelFontSize: 7.5, catAxisLabelColor: INK, catAxisLabelFontFace: '+mn-lt', catAxisLineShow: false,
    valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
    showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 7, dataLabelColor: INK, dataLabelFontFace: '+mn-lt', dataLabelFormatCode: '+0.0"%";-0.0"%"',
    showLegend: false, plotArea: { fill: { color: CARD } }, objectName: seg + ' 12M performance chart', altText: `${seg}: 12-month share price performance by company` });

  const runs = [];
  const block = (label, col, items) => {
    runs.push({ text: label, options: { bold: true, color: col, fontSize: 9.5, breakLine: true, paraSpaceBefore: runs.length ? 3 : 0 } });
    items.forEach(([id, t]) => {
      runs.push({ text: `${SHORT[id]} ${pct(perf(seg, id).all)}: `, options: { bold: true, color: INK, fontSize: 8.5 } });
      runs.push({ text: t, options: { color: INK, fontSize: 8.5, breakLine: true, paraSpaceAfter: 2 } });
    });
  };
  block('▲ Top performers', GREEN, A[seg].top);
  block('▼ Lagging', RED, A[seg].low);
  if (A[seg].note) runs.push({ text: A[seg].note, options: { italic: true, color: '595959', fontSize: 8, paraSpaceBefore: 3 } });
  else runs[runs.length - 1].options.breakLine = false;
  s.addText(runs, { x: x + 0.15, y: Y + 2.5, w: W - 0.3, h: H - 2.58, valign: 'top', margin: 0, isTextBox: true, objectName: seg + ' analysis' });
});

s.addText('Source: Nasdaq share prices, 3 Dec 2025 – 3 Dec 2026, local currency, excl. dividends; company releases and press (links in the notes). Aalberts in red, AEX index in green.',
  { x: 0.85, y: 6.7, w: 11.6, h: 0.22, fontSize: 8, color: GREY, margin: 0, isTextBox: true, objectName: 'Source' });

s.addNotes([
  'Sources for the explanations:',
  'Aalberts Q3 2026 results (22 Oct 2026): https://www.financialcontent.com/article/gnwcq-2026-10-22-aalberts-nv-aalberts-reports-third-quarter-2026-results',
  'Aalberts H1 2026 / Broen divestment / buyback: https://www.investing.com/news/company-news/aalberts-h1-2026-slides-semicon-surges-as-margins-expand-across-segments-93CH-4807760',
  'Watts Q3 2026: https://www.morningstar.com/news/business-wire/20261104302852/watts-water-technologies-reports-record-third-quarter-2026-results',
  'Reliance Worldwide / Brookfield: https://bam.brookfield.com/press-releases/brookfield-agrees-acquire-reliance-worldwide-corporation',
  'Geberit: https://www.hl.co.uk/shares/stock-market-news/company--news/geberit-warns-of-geopolitical-risks-after-steady-first-quarter',
  'Mueller Industries: https://www.fool.com/investing/2026/03/08/why-mueller-industries-stock-flopped-in-february/',
  'Georg Fischer: https://www.georgfischer.com/en/newsroom/media-releases/newsdetail.html/news/gf/2026/gf-completes-divestment-of-gf-casting-solutions-and-becomes-a-pure-play-flow-solutions-company',
  'Oerlikon / Barmag: https://uk.investing.com/news/stock-market-news/oc-oerlikon-shares-surge-on-barmag-divestment-news-93CH-4065924',
  'Bodycote / Apollo: https://www.ajbell.co.uk/news/articles/apollo-decides-against-making-takeover-offer-bodycote',
  'Valeo H1 2026: https://www.valeo.com/en/press-release-h1-2026-results/',
  'Legrand acquisitions: https://live.euronext.com/en/products/equities/company-news/2026-04-01-legrand-announces-2-acquisitions-datacenters-keydak-china',
  'Ultra Clean Q2 2026: https://www.barchart.com/story/news/3619457/ultra-clean-reports-second-quarter-2026-financial-results',
  'MKS Q3 2026: https://www.morningstar.com/news/globe-newswire/9870474/mks-inc-reports-third-quarter-2026-financial-results',
  'BESI / Applied Materials: https://www.trendforce.com/news/2026-10-27/news-applied-materials-to-double-besi-stake-to-20-on-hybrid-bonding-demand-pending-u-s-antitrust-review/',
  'Frencken H1 2026: https://quartr.com/events/frencken-group-limited-e28-h1-2026_F6lbYiim',
].join('\n'));

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log('ok', OUT); })();
