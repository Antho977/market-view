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

// story per segment: headline, top / underperformers [id, driver, text], also, to watch
const S = {
  Building: {
    head: 'Takeover and acquisition stories led; Geberit, Mueller and Belimo lagged despite growing sales.',
    top: [['wts-us', 'Acquisitions', 'three acquisitions closed Nov 2025 add 6–7% to sales; record quarters.'],
          ['rwc-asx', 'Takeover', 'Brookfield cash offer of US$3.38/share, recommended by the board; deal in its final steps.'],
          ['imi-lon', 'Capital return', '£500m buyback, 6th year of mid-single-digit organic growth.'],
          ['gf-swx', 'Divestments', 'sold Casting Solutions (Feb) and Precicast (Sep): now pure flow solutions.']],
    low: [['bean-swx', 'Slower growth ahead', 'H1 sales +29.6% (data centres), but the company expects slower growth in H2.'],
          ['mli-us', 'Tariffs', 'tariff costs and lower copper/brass volumes; no quick rebound expected in 2026.'],
          ['gebn-swx', 'Mixed Europe', 'lagged despite 9M sales +5.7% (local currencies); Western Europe flat (France, UK).']],
    also: null,
    watch: 'Reliance Worldwide leaves the peer group once the Brookfield deal is implemented. Geberit FY results ~10 March.' },
  Industry: {
    head: 'Takeovers and divestments explain the top of the ranking; autos and a spin-off weigh on the bottom.',
    top: [['oerl-swx', 'Divestment', 'Barmag sold to Rieter (EV CHF 850m, closed Feb 2026), CHF 0.65 special dividend.'],
          ['boy-lon', 'Takeover', 'after Apollo and CVC approaches, recommended Veritas cash offer at 940p (Sep 2026).'],
          ['abbn-swx', 'Divestment', 'Robotics sold to SoftBank (EV US$5.4bn); China part of the deal blocked.']],
    low: [['hon-us', 'Spin-off', 'Aerospace spun off on 29 June (1 share per 2 Honeywell shares): 12-month comparison distorted.'],
          ['lr-par', 'Acquisitions', 'lagged despite 9M organic growth +12.7%, 7 acquisitions and targets raised.'],
          ['fr-par', 'Auto market', 'H1 sales −3% with lower vehicle production; 2026 targets only confirmed.']],
    also: null,
    watch: 'Bodycote leaves the peer group after the Veritas deal (Q1 2027). ABB–SoftBank closing still pending.' },
  Semicon: {
    head: 'AI-driven equipment demand lifted the whole segment; Aalberts ranks first.',
    top: [['uctt-us', 'AI demand', 'Q2 revenue US$645m (+21% q-o-q), back to a net profit.'],
          ['mksi-us', 'AI demand', 'Q3 semiconductor revenue +54% y-o-y; debt being repaid.'],
          ['lrcx-us', 'AI demand', 'record June quarter (revenue US$6.7bn), then +22% in the Sept quarter.']],
    low: [['besi-ams', 'Timing', 'Q3 orders +96%, but Q4 guided flat as customers moved deliveries to H1 2027.'],
          ['e28-ses', 'Results', 'H1 profit slightly down (S$19.3m vs S$19.9m), below its own expectations.'],
          ['vacn-swx', 'Results / M&A', 'H1 sales −8% despite record orders; acquired Atonarp.']],
    also: null,
    watch: 'Last month 7 of 9 peers fell 6–16% (Aalberts −2.0%). Q4 results from late January (ASML, Lam, KLA).' },
};

const s = pres.addSlide({ masterName: 'CONTENT' });
s.addText([{ text: 'Market overview | ', options: { bold: true } }, { text: 'top and underperformers by segment' }], { placeholder: 'title' });

const aal = perf('Building', 'aalb-ams'), aex = perf('Building', 'aex');
const [rB, nB] = rankOf('Building'), [rI, nI] = rankOf('Industry'), [rS, nS] = rankOf('Semicon');
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 1.13, w: 11.75, h: 0.62, rectRadius: 0.08, fill: { color: 'FBE5E8' }, line: { type: 'none' }, objectName: 'Key message box' });
s.addText([
  { text: `Aalberts ${pct(aal.all)} over 12 months vs AEX ${pct(aex.all)}: #${rB} of ${nB} in Building, #${rI} of ${nI} in Industry, #${rS} of ${nS} in Semicon.`, options: { bold: true, color: DRED, breakLine: true } },
  { text: 'The biggest moves came from takeovers, divestments and the AI equipment cycle rather than from the underlying building and industrial markets.', options: { color: INK } },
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

  const runs = [{ text: d.head, options: { bold: true, color: INK, fontSize: 9.5, breakLine: true, paraSpaceAfter: 3 } }];
  const block = (label, col, items) => {
    runs.push({ text: label, options: { bold: true, color: col, fontSize: 10, breakLine: true, paraSpaceBefore: 5 } });
    items.forEach(([id, drv, txt]) => {
      runs.push({ text: `${SHORT[id]} `, options: { bold: true, color: INK, fontSize: 8.5 } });
      runs.push({ text: pct(perf(seg, id).all), options: { bold: true, color: col, fontSize: 8.5 } });
      runs.push({ text: ` · ${drv}: `, options: { bold: true, color: '595959', fontSize: 8.5 } });
      runs.push({ text: txt, options: { color: INK, fontSize: 8.5, breakLine: true, paraSpaceAfter: 2 } });
    });
  };
  block('▲ Top performers', '00875A', d.top);
  block('▼ Underperformers', RED, d.low);
  if (d.also) runs.push({ text: d.also, options: { italic: true, color: '595959', fontSize: 8, paraSpaceBefore: 4 } });
  else runs[runs.length - 1].options.breakLine = false;
  s.addText(runs, { x: x + 0.15, y: Y + 0.86, w: W - 0.3, h: H - 0.86 - 0.7, valign: 'top', margin: 0, isTextBox: true, objectName: seg + ' analysis' });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.12, y: Y + H - 0.64, w: W - 0.24, h: 0.52, rectRadius: 0.06, fill: { color: 'FFFFFF' }, line: { type: 'none' }, objectName: seg + ' watch box' });
  s.addText([{ text: 'To watch  ', options: { bold: true, color: RED } }, { text: d.watch, options: { color: INK } }],
    { x: x + 0.22, y: Y + H - 0.64, w: W - 0.44, h: 0.52, fontSize: 8.5, valign: 'middle', margin: 0, isTextBox: true, objectName: seg + ' watch' });
});

s.addText('Share price change in local currency, excl. dividends, 3 Dec 2025 – 3 Dec 2026 (Nasdaq). Top and bottom peers per segment. Explanations from official company releases and regulatory filings; links in the notes.',
  { x: 0.85, y: 6.7, w: 11.7, h: 0.22, fontSize: 7.5, color: GREY, margin: 0, isTextBox: true, objectName: 'Source' });

s.addNotes([
  'Share prices: Nasdaq extracts, 3 Dec 2025 – 3 Dec 2026. Explanations: official company releases, stock-exchange announcements and SEC filings only.',
  'Aalberts Q3 2026: https://www.globenewswire.com/news-release/2026/10/22/3386031/0/en/aalberts-n-v-aalberts-reports-third-quarter-2026-results.html',
  'Aalberts H1 2026: https://ml-eu.globenewswire.com/Resource/Download/f4dfb894-080f-4a11-a7af-1c2c585a91a9',
  'Watts Q3 2026 (company release, Business Wire): https://www.businesswire.com/news/home/20261104302852/en/',
  'Reliance Worldwide / Brookfield: https://www.rwc.com/news/rwc-enters-scheme-implementation-deed-brookfield ; https://www.rwc.com/investors',
  'IMI H1 2026 (RNS): https://www.investegate.co.uk/announcement/rns/imi--imi/half-year-results/9697072',
  'Belimo H1 2026: https://report.belimo.com/HY26/en/management-report',
  'Mueller Industries Q4 2025: https://ir.muellerindustries.com/news/press-releases/detail/188/mueller-industries-inc-reports-fiscal-2025-fourth-quarter',
  'Geberit 9M 2026: https://www.geberit.com/assets/downloads/media-releases/2026/media-release-third-quarter-2026.pdf',
  'Georg Fischer: https://www.georgfischer.com/en/newsroom/media-releases/newsdetail.html/news/gf/2026/gf-completes-divestment-of-gf-casting-solutions-and-becomes-a-pure-play-flow-solutions-company',
  'Oerlikon / Barmag: https://www.oerlikon.com/en/about-us/media/press-releases/oerlikon-completes-divestment-of-barmag/',
  'Bodycote / Veritas (RNS): https://www.investegate.co.uk/announcement/rns/bodycote--boy/recommended-cash-acquisition-of-bodycote-plc/9747189',
  'ABB Robotics: https://www.abb.com/global/en/news/140154/update-on-divestment-of-abb-robotics',
  'Honeywell Aerospace spin-off: https://www.honeywell.com/us/en/news/press-releases/2026/06/honeywell-aerospace-completes-spin-off-from-honeywell-technologies-and-begins-trading-on-nasdaq',
  'Legrand 9M 2026: https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/9m/Legrand_Press_Release_Results_9M2026_1793791550.pdf',
  'Valeo H1 2026: https://www.valeo.com/en/press-release-h1-2026-results/',
  'Ultra Clean Q2 2026 (SEC): https://www.sec.gov/Archives/edgar/data/1275014/000162828026051853/q22026pressrelease.htm',
  'MKS Q3 2026 (company release, GlobeNewswire): https://www.morningstar.com/news/globe-newswire/9870474/mks-inc-reports-third-quarter-2026-financial-results',
  'Lam Research: https://investor.lamresearch.com/2026-10-21-Lam-Research-Corporation-Reports-Financial-Results-for-the-Quarter-Ended-September-27,-2026',
  'BESI Q3 2026: https://www.besi.com/investor-relations/press-releases/details/be-semiconductor-industries-nv-announces-q3-2026-results/',
  'Frencken 1H 2026 (SGX): https://links.sgx.com/1.0.0/corporate-announcements/LQ0P3ZB0TGI8QEAU/900813_Frencken_Result%20Announcement_1H2026.pdf',
  'VAT H1 2026: https://www.vatgroup.com/news/vat-medienmitteilung-zum-halbjahresabschluss-2026',
].join('\n'));

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log('ok', OUT); })();
