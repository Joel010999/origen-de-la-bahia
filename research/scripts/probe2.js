const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-AR' });
  const p = await ctx.newPage();
  await p.goto('https://www.origendelabahia.com.ar/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(3000);
  await p.click('button[aria-label="Cerrar popup"]').catch(e=>console.log('noclose'));
  await p.waitForTimeout(800);
  // inspect search form
  const form = await p.evaluate(() => { const f = document.querySelector('button[aria-label="Buscar"]').closest('form'); return { action: f.getAttribute('action'), method: f.getAttribute('method'), target: f.getAttribute('target'), html: f.outerHTML.replace(/class="[^"]*"/g,'').slice(0, 2500) }; });
  console.log('FORM', JSON.stringify(form, null, 1));
  // set promo code to test param
  await p.fill('input[placeholder="Código promocional"]', 'TESTCODE').catch(()=>{});
  const [np] = await Promise.all([
    ctx.waitForEvent('page', { timeout: 10000 }).catch(() => null),
    p.click('button[aria-label="Buscar"]'),
  ]);
  await p.waitForTimeout(6000);
  console.log('SAME TAB', p.url());
  if (np) { await np.waitForLoadState(); console.log('NEW TAB', np.url()); }
  const target = np || p;
  await target.screenshot({ path: 'after_search.png', fullPage: false });
  // Iniciar sesion
  await p.goto('https://www.origendelabahia.com.ar/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2000);
  await p.click('button[aria-label="Cerrar popup"]').catch(()=>{});
  await p.click('button:has-text("Iniciar sesión")').catch(e=>console.log('login err'));
  await p.waitForTimeout(2500);
  await p.screenshot({ path: 'login.png' });
  console.log('LOGIN URL', p.url());
  // popup frequency: reload and check popup again
  await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(3000);
  console.log('POPUP AFTER RELOAD', await p.locator('button[aria-label="Cerrar popup"]').count());
  console.log('STORAGE', await p.evaluate(() => JSON.stringify({ls: Object.keys(localStorage), ss: Object.keys(sessionStorage)})));
  await b.close();
})();
