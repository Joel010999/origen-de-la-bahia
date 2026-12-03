const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-AR' });
  const p = await ctx.newPage();
  const reqs = [];
  p.on('request', r => reqs.push(r.method() + ' ' + r.resourceType() + ' ' + r.url()));
  await p.goto('https://www.origendelabahia.com.ar/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(4000);
  const cookies = await ctx.cookies();
  const ls = await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)));
  const dl = await p.evaluate(() => JSON.stringify((window.dataLayer||[]).map(e => { try { return JSON.parse(JSON.stringify(e)); } catch { return String(e); } })).slice(0, 6000));
  const globals = await p.evaluate(() => Object.keys(window).filter(k => /pxsol|asksuite|ebx|fw4|gtag|fbq|dataLayer|google|clarity|hotjar|bot|chat/i.test(k)));
  // popup
  const popupHtml = await p.evaluate(() => { const el = [...document.querySelectorAll('*')].find(e => /ESPECIAL PRIMAVERA/i.test(e.textContent) && e.children.length < 15 && e.textContent.length < 400); return el ? el.outerHTML.slice(0, 3000) : null; });
  const waBtn = await p.evaluate(() => [...document.querySelectorAll('a')].filter(a => /wa\.me|whatsapp/i.test(a.href + a.className + a.innerHTML)).map(a => a.outerHTML.slice(0, 400)));
  const forms = await p.evaluate(() => [...document.querySelectorAll('form, input, select, button')].map(e => e.tagName + ' ' + (e.name||'') + ' ' + (e.type||'') + ' ' + (e.placeholder||'') + ' ' + (e.textContent||'').trim().slice(0,40)));
  fs.writeFileSync('home_probe.json', JSON.stringify({ cookies, ls, dl, globals, popupHtml, waBtn, forms, reqs }, null, 2));
  // close popup and click Buscar
  try { await p.click('[aria-label*="errar" i], button:has-text("×")', { timeout: 3000 }); } catch (e) {}
  const [np] = await Promise.all([
    ctx.waitForEvent('page', { timeout: 15000 }).catch(() => null),
    p.click('button:has-text("Buscar")', { timeout: 10000 }).catch(e => console.log('click err', e.message)),
  ]);
  await p.waitForTimeout(5000);
  console.log('after Buscar same tab url:', p.url());
  if (np) { await np.waitForLoadState(); console.log('new tab url:', np.url()); }
  // popup CTA
  await p.goto('https://www.origendelabahia.com.ar/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000);
  const cta = await p.evaluate(() => [...document.querySelectorAll('a,button')].filter(a => /Ver tarifas|Reservar|Check-in|Iniciar/i.test(a.textContent)).map(a => a.tagName + ' ' + a.textContent.trim() + ' -> ' + (a.href || a.getAttribute('onclick') || '') + ' target=' + (a.target||'')));
  console.log(JSON.stringify(cta, null, 1));
  await b.close();
})();
