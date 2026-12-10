// One-pager: peer analysis by segment (12 months), Aalberts style.
const pptxgen = require('pptxgenjs');
const fs = require('fs');
const SK = '/root/.claude/skills/synced/889f34c0-537b-48a8-a05c-316b06064732_c81989cc-ee10-4c49-87f7-1a0b0cda12e6/pptx';
const { applyTheme } = require(SK + '/scripts/apply_theme.js');
const D = JSON.parse(fs.readFileSync(__dirname + '/data.json'));
const OUT = process.argv[2] || '/home/user/Peer_analysis_by_segment_December_2026_v2.pptx';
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
// Driver types
const T = { offer: ['TAKEOVER', DRED], ma: ['M&A', '0070C0'], res: ['RESULTS', '00875A'], mkt: ['MARKET', '7F7F7F'] };
const A = {
  Building: {
    top: [['wts-us', 'ma', 'Acquisitions closed Nov 2025 (Haws, Superior Boiler, Saudi Cast) add 6–7% to sales; record quarters, Q3 EPS +77%, outlook raised.'],
          ['rwc-asx', 'offer', 'Brookfield offer accepted (Sep 2026): US$3.38/share in cash, EV ~US$2.8bn; closing expected Q1 2027.'],
          ['imi-lon', 'res', '£500m buyback (half done by June), 6th year of mid-single-digit organic growth, guidance confirmed.']],
    low: [['gebn-swx', 'mkt', 'Weaker volumes, price normalisation; no European recovery expected in 2026.'],
          ['mli-us', 'mkt', 'US tariffs, lower copper/brass volumes; no strong recovery expected in 2026.'],
          ['bean-swx', 'mkt', 'Data-centre growth (H1 sales +29.6%) but high valuation; Jefferies downgrade hit the shares.']],
    note: ['ma', 'Georg Fischer sold Casting Solutions (Feb) and Precicast (Sep): now a pure flow-solutions player.'] },
  Industry: {
    top: [['oerl-swx', 'ma', 'Barmag (man-made fibres) sold to Rieter, closed Feb 2026 (EV CHF 850m); CHF 0.65 special dividend; H1 beat, guidance raised.'],
          ['boy-lon', 'offer', 'Apollo cash proposal at 885p (May 2026, +19% on the day); no firm offer followed (June), shares kept a re-rating.'],
          ['abbn-swx', 'ma', 'Robotics sold to SoftBank (EV US$5.4bn, ~US$2.4bn gain); China blocked its part of the deal, talks ongoing.']],
    low: [['fr-par', 'mkt', 'Auto exposure: H1 sales −3%, Q3 −2.6% like-for-like with lower vehicle output; 2026 guidance only kept.'],
          ['lr-par', 'ma', 'Lagged despite H1 sales +17% (data centres), 7 bolt-on acquisitions in 2026 and targets raised in July.'],
          ['hon-us', 'ma', 'Aerospace spun off end June 2026 (1 HONA for 2 HON, with a 1-for-2 reverse split); shares fell after the separation.']],
    note: null },
  Semicon: {
    top: [['uctt-us', 'res', 'AI-driven equipment demand: Q2 revenue US$645m, back to GAAP profit; very volatile (−15.8% last month).'],
          ['mksi-us', 'res', 'Q3 semicon revenue +54% y-o-y; deleveraging (>US$1bn debt repaid since Feb 2024).'],
          ['lrcx-us', 'res', 'Record June quarter (revenue US$6.7bn, +30%), driven by NAND upgrades for AI storage.']],
    low: [['besi-ams', 'ma', 'Lagged despite hybrid-bonding orders doubling; Applied Materials raising its stake to ~20% (Oct 2026).'],
          ['e28-ses', 'res', 'H1 2026 EPS slightly down (4.50 vs 4.67 Sct); FY2026 still expected above FY2025.'],
          ['vacn-swx', 'res', 'H1 sales −8.3%, but record orders (CHF 856m, +75%) and 2026 guidance kept.']],
    note: ['mkt', 'Last month: 7 of 9 semicon peers fell 6–16% after the rally (MKS +8.8%); Aalberts −2.0%.'] },
};
const median = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };

const s = pres.addSlide({ masterName: 'CONTENT' });
s.addText([{ text: 'Market overview | ', options: { bold: true } }, { text: 'peer analysis by segment, last 12 months' }], { placeholder: 'title' });

const aal = perf('Building', 'aalb-ams'), aex = perf('Building', 'aex');
const [rB, nB] = rankOf('Building'), [rI, nI] = rankOf('Industry'), [rS, nS] = rankOf('Semicon');
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 1.13, w: 11.75, h: 0.62, rectRadius: 0.08, fill: { color: 'FBE5E8' }, line: { type: 'none' }, objectName: 'Key message box' });
s.addText([
  { text: `Aalberts ${pct(aal.all)} over 12 months (AEX ${pct(aex.all)}): #${rB} of ${nB} in Building, #${rI} of ${nI} in Industry, #${rS} of ${nS} in Semicon.`, options: { bold: true, color: DRED, breakLine: true } },
  { text: 'Drivers: Q3 semicon revenue almost doubled (€201m, +34% organic, AI demand), Q3 EBITA margin 13.8%, €75m buyback done, Broen divested.', options: { color: INK } },
], { x: 0.95, y: 1.13, w: 11.5, h: 0.62, fontSize: 11, valign: 'middle', margin: 0, isTextBox: true, objectName: 'Key message' });

const W = 3.78, GAP = 0.205, Y = 1.9, H = 4.72;
['Building', 'Industry', 'Semicon'].forEach((seg, k) => {
  const x = 0.8 + k * (W + GAP);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: Y, w: W, h: H, rectRadius: 0.12, fill: { color: CARD }, line: { type: 'none' },
    shadow: { type: 'outer', color: '000000', opacity: 0.25, blur: 4, offset: 2, angle: 45 }, objectName: seg + ' card' });
  const pw = 2.2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + (W - pw) / 2, y: Y + 0.14, w: pw, h: 0.33, rectRadius: 0.06, fill: { color: DRED }, line: { type: 'none' }, objectName: seg + ' header' });
  s.addText(seg, { x: x + (W - pw) / 2, y: Y + 0.14, w: pw, h: 0.33, fontSize: 15, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: seg + ' header text' });

  // three stat tiles: Aalberts rank, peer median, spread
  const peers = D.segments[seg].filter(r => !r.self && !r.index);
  const [r, n] = rankOf(seg), best = peers.reduce((a, b) => b.all > a.all ? b : a), worst = peers.reduce((a, b) => b.all < a.all ? b : a);
  const tiles = [[`#${r} / ${n}`, 'Aalberts rank'], [pct(median(peers.map(p => p.all))), 'Peer median'], [`${pct(best.all).slice(0, -1)} | ${pct(worst.all)}`, 'Best | worst peer']];
  const tw = (W - 0.3 - 0.2) / 3;
  tiles.forEach(([big, small], i) => {
    const tx = x + 0.15 + i * (tw + 0.1);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: tx, y: Y + 0.6, w: tw, h: 0.62, rectRadius: 0.06, fill: { color: 'FFFFFF' }, line: { type: 'none' }, objectName: `${seg} tile ${i + 1}` });
    s.addText([{ text: big, options: { bold: true, fontSize: i === 2 ? 11 : 15, color: i === 0 ? RED : INK, breakLine: true } }, { text: small, options: { fontSize: 7.5, color: GREY } }],
      { x: tx, y: Y + 0.6, w: tw, h: 0.62, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: `${seg} tile ${i + 1} text` });
  });

  const runs = [];
  const block = (label, col, items) => {
    runs.push({ text: label, options: { bold: true, color: col, fontSize: 10, breakLine: true, paraSpaceBefore: runs.length ? 4 : 0 } });
    items.forEach(([id, t, txt]) => {
      runs.push({ text: T[t][0] + '  ', options: { bold: true, color: T[t][1], fontSize: 7 } });
      runs.push({ text: `${SHORT[id]} ${pct(perf(seg, id).all)}: `, options: { bold: true, color: INK, fontSize: 8.5 } });
      runs.push({ text: txt, options: { color: INK, fontSize: 8.5, breakLine: true, paraSpaceAfter: 2.5 } });
    });
  };
  block('▲ Top performers', GREEN, A[seg].top);
  block('▼ Lagging', RED, A[seg].low);
  const nt = A[seg].note;
  if (nt) { runs.push({ text: T[nt[0]][0] + '  ', options: { bold: true, color: T[nt[0]][1], fontSize: 7, paraSpaceBefore: 3 } }); runs.push({ text: nt[1], options: { italic: true, color: '595959', fontSize: 8 } }); }
  else runs[runs.length - 1].options.breakLine = false;
  s.addText(runs, { x: x + 0.15, y: Y + 1.34, w: W - 0.3, h: H - 1.42, valign: 'top', margin: 0, isTextBox: true, objectName: seg + ' analysis' });
});

s.addText([
  { text: 'Driver tags: ', options: { bold: true } },
  { text: 'TAKEOVER', options: { bold: true, color: DRED } }, { text: ' offer / approach  ·  ' },
  { text: 'M&A', options: { bold: true, color: '0070C0' } }, { text: ' acquisitions, divestments, spin-offs  ·  ' },
  { text: 'RESULTS', options: { bold: true, color: '00875A' } }, { text: ' earnings, guidance, buybacks  ·  ' },
  { text: 'MARKET', options: { bold: true, color: '7F7F7F' } }, { text: ' end-market, valuation.   Source: Nasdaq, 3 Dec 2025 – 3 Dec 2026, local currency, excl. dividends; company releases and press (notes).' },
], { x: 0.85, y: 6.68, w: 11.7, h: 0.28, fontSize: 7.5, color: GREY, margin: 0, valign: 'middle', isTextBox: true, objectName: 'Legend and source' });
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
