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
const median = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const P = (seg, id) => `${SHORT[id]} ${pct(perf(seg, id).all)}`;

// story per segment: headline, themes (title + points [ [company, text] ]), to watch
const S = {
  Building: {
    head: 'Deals and acquisitions drove the leaders; weak European construction held back the laggards.',
    themes: [
      ['Takeover and acquisitions', [['rwc-asx', 'Brookfield cash offer accepted (Sep), closing Q1 2027.'], ['wts-us', '3 acquisitions add 6–7% to sales; record quarters, outlook raised.']]],
      ['Portfolio reshaping', [['gf-swx', 'sold Casting Solutions and Precicast: now pure flow solutions.'], ['imi-lon', '£500m buyback, steady organic growth.']]],
      ['Weak end markets', [['gebn-swx', 'lower volumes, no European recovery in 2026.'], ['mli-us', 'US tariffs, lower copper volumes.'], ['bean-swx', 'de-rated despite data-centre growth.']]],
    ],
    watch: 'Reliance Worldwide leaves the peer group after delisting (Q1 2027). Geberit FY results ~10 March.' },
  Industry: {
    head: 'Corporate actions explain the top of the ranking; autos and a spin-off weigh on the bottom.',
    themes: [
      ['Divestments and bids', [['oerl-swx', 'Barmag sold to Rieter (CHF 850m), special dividend, guidance raised.'], ['boy-lon', 'Apollo bid at 885p (May), withdrawn in June.'], ['abbn-swx', 'Robotics sold to SoftBank (US$5.4bn).']]],
      ['Lagging end markets', [['fr-par', 'lower vehicle production, sales down.'], ['lr-par', 'lagged despite data-centre growth and 7 acquisitions.']]],
      ['Change in scope', [['hon-us', 'Aerospace spun off end June: 12-month comparison distorted.']]],
    ],
    watch: 'ABB–SoftBank closing (China part blocked). Bodycote: Apollo free to bid again since early December.' },
  Semicon: {
    head: 'The AI equipment cycle lifted the whole segment; Aalberts led as its semicon revenue doubled in Q3.',
    themes: [
      ['AI-driven demand', [['uctt-us', 'revenue up, back to profit.'], ['mksi-us', 'semicon revenue +54% in Q3, debt cut.'], ['lrcx-us', 'record quarter on NAND upgrades.']]],
      ['Slower followers', [['besi-ams', 'despite record hybrid-bonding orders and Applied Materials’ stake to ~20%.'], ['vacn-swx', 'H1 sales −8%, but record orders.'], ['e28-ses', 'H1 EPS slightly down.']]],
      ['Recent pull-back', [[null, 'Last month 7 of 9 peers fell 6–16% after the rally; Aalberts only −2.0%.']]],
    ],
    watch: 'Q4 results from late January (ASML, Lam, KLA): first view on 2027 equipment demand.' },
};

const s = pres.addSlide({ masterName: 'CONTENT' });
s.addText([{ text: 'Market overview | ', options: { bold: true } }, { text: 'what moved the peers over the last 12 months' }], { placeholder: 'title' });

const aal = perf('Building', 'aalb-ams'), aex = perf('Building', 'aex');
const [rB, nB] = rankOf('Building'), [rI, nI] = rankOf('Industry'), [rS, nS] = rankOf('Semicon');
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 1.13, w: 11.75, h: 0.62, rectRadius: 0.08, fill: { color: 'FBE5E8' }, line: { type: 'none' }, objectName: 'Key message box' });
s.addText([
  { text: `Aalberts ${pct(aal.all)} over 12 months vs AEX ${pct(aex.all)}: #${rB} of ${nB} in Building, #${rI} of ${nI} in Industry, #${rS} of ${nS} in Semicon.`, options: { bold: true, color: DRED, breakLine: true } },
  { text: 'Across segments, the biggest moves came from takeover bids, divestments and the AI equipment cycle rather than from the underlying building and industrial markets.', options: { color: INK } },
], { x: 0.95, y: 1.13, w: 11.5, h: 0.62, fontSize: 11, valign: 'middle', margin: 0, isTextBox: true, objectName: 'Key message' });

const W = 3.78, GAP = 0.205, Y = 1.9, H = 4.75;
['Building', 'Industry', 'Semicon'].forEach((seg, k) => {
  const x = 0.8 + k * (W + GAP), d = S[seg];
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: Y, w: W, h: H, rectRadius: 0.12, fill: { color: CARD }, line: { type: 'none' },
    shadow: { type: 'outer', color: '000000', opacity: 0.25, blur: 4, offset: 2, angle: 45 }, objectName: seg + ' card' });
  const pw = 2.2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + (W - pw) / 2, y: Y + 0.14, w: pw, h: 0.33, rectRadius: 0.06, fill: { color: DRED }, line: { type: 'none' }, objectName: seg + ' header' });
  s.addText(seg, { x: x + (W - pw) / 2, y: Y + 0.14, w: pw, h: 0.33, fontSize: 15, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: seg + ' header text' });

  const peers = D.segments[seg].filter(r => !r.self && !r.index), [r, n] = rankOf(seg);
  s.addText([
    { text: `Aalberts #${r} of ${n}`, options: { bold: true, color: RED } },
    { text: `   ·   peer median ${pct(median(peers.map(p => p.all)))}   ·   AEX ${pct(aex.all)}`, options: { color: '595959' } },
  ], { x: x + 0.15, y: Y + 0.55, w: W - 0.3, h: 0.24, fontSize: 9, align: 'center', margin: 0, isTextBox: true, objectName: seg + ' stats' });

  const runs = [{ text: d.head, options: { bold: true, color: INK, fontSize: 10, breakLine: true, paraSpaceAfter: 4 } }];
  d.themes.forEach(([t, pts]) => {
    runs.push({ text: t, options: { bold: true, color: DRED, fontSize: 9.5, breakLine: true, paraSpaceBefore: 5 } });
    pts.forEach(([id, txt]) => {
      if (id) {
        const v = perf(seg, id).all;
        runs.push({ text: SHORT[id] + ' ', options: { bold: true, color: INK, fontSize: 9 } });
        runs.push({ text: pct(v), options: { bold: true, color: v >= median(peers.map(p => p.all)) ? '00875A' : RED, fontSize: 9 } });
        runs.push({ text: ': ' + txt, options: { color: INK, fontSize: 9, breakLine: true, paraSpaceAfter: 2 } });
      } else runs.push({ text: txt, options: { color: INK, fontSize: 9, breakLine: true } });
    });
  });
  runs[runs.length - 1].options.breakLine = false;
  s.addText(runs, { x: x + 0.15, y: Y + 0.88, w: W - 0.3, h: H - 0.88 - 0.85, valign: 'top', margin: 0, isTextBox: true, objectName: seg + ' analysis' });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.12, y: Y + H - 0.8, w: W - 0.24, h: 0.68, rectRadius: 0.06, fill: { color: 'FFFFFF' }, line: { type: 'none' }, objectName: seg + ' watch box' });
  s.addText([{ text: 'To watch  ', options: { bold: true, color: RED } }, { text: d.watch, options: { color: INK } }],
    { x: x + 0.22, y: Y + H - 0.8, w: W - 0.44, h: 0.68, fontSize: 8.5, valign: 'middle', margin: 0, isTextBox: true, objectName: seg + ' watch' });
});

s.addText('Share price change in local currency, excl. dividends, 3 Dec 2025 – 3 Dec 2026 (Nasdaq). Green = above the segment’s peer median, red = below. Explanations from company releases and press; links in the notes.',
  { x: 0.85, y: 6.7, w: 11.7, h: 0.22, fontSize: 7.5, color: GREY, margin: 0, isTextBox: true, objectName: 'Source' });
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
  'IMI H1 2026: https://www.investegate.co.uk/announcement/rns/imi--imi/half-year-results/9697072',
  'ABB Robotics: https://new.abb.com/news/detail/140154/update-on-divestment-of-abb-robotics',
  'Honeywell Aerospace spin-off: https://honeywell.com/us/en/news/press-releases/2026/06/honeywell-aerospace-completes-spin-off-from-honeywell-technologies-and-begins-trading-on-nasdaq',
  'Lam Research June quarter: https://www.nasdaq.com/articles/lam-research-q4-earnings-call-highlights',
  'Belimo: https://quartr.com/events/belimo-holding-ag-bean-h1-2026_oCbiKSuL',
  'VAT Group H1 2026: https://www.vermoegenszentrum.ch/en/stock-exchange-and-markets/news/vat-group-h1-results-slip-expects-q3-sales-improve',
].join('\n'));

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log('ok', OUT); })();
