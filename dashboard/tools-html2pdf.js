const { chromium } = require('playwright'); const fs = require('fs');
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); // [{html, pdf, url, title}]
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ javaScriptEnabled: false });
  await ctx.route('**/*', r => r.request().resourceType() === 'document' ? r.continue() : r.abort());
  for (const j of jobs) { const p = await ctx.newPage();
    try {
      let html = fs.readFileSync(j.html, 'utf8');
      await p.setContent(html, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await p.evaluate(({ url, title, sec }) => {
        if (!sec) { const m = document.querySelector('article') || document.querySelector('main') || document.querySelector('[role=main]'); if (m) { const k = m.cloneNode(true); document.body.innerHTML = ''; document.body.appendChild(k); } document.querySelectorAll('nav,header,footer,script,style,iframe,form,button,svg,[class*=cookie],[class*=share],[class*=breadcrumb]').forEach(e => e.remove()); }
        document.querySelectorAll('img').forEach(e => e.remove());
        const s = document.createElement('style'); s.textContent = 'body{font-family:Arial,Helvetica,sans-serif;font-size:10.5pt;color:#111;max-width:none;margin:0} table{border-collapse:collapse;font-size:9pt} td,th{padding:2px 4px}' + (sec ? '' : ' a{color:#111;text-decoration:none} h1{font-size:16pt} h2{font-size:13pt}'); (document.head || document.body).appendChild(s);
        const d = document.createElement('div'); d.style.cssText = 'font:9pt Arial;color:#666;border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:12px'; d.textContent = 'Copy of the official publication: ' + title + ' — source: ' + url; document.body.prepend(d);
      }, { url: j.url, title: j.title, sec: /sec\.gov/.test(j.url) });
      const len = await p.evaluate(() => document.body.innerText.length);
      await p.pdf({ path: j.pdf, format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '10mm', right: '10mm' } });
      console.log('OK', j.pdf.split('/').pop(), len, fs.statSync(j.pdf).size);
    } catch (e) { console.log('ERR', j.pdf, e.message.split('\n')[0]); }
    await p.close(); }
  await b.close(); })();
