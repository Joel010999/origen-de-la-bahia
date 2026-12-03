const { chromium } = require('playwright');
const fs=require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale:'es-AR' })).newPage();
  await p.goto('https://www.origendelabahia.com.ar/app/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(10000);
  await p.screenshot({ path: 'C:/solo/jarry/research/content/_app_.png' });
  fs.writeFileSync('C:/solo/jarry/research/content/_app_.txt', p.url()+'\n'+await p.evaluate(()=>document.title+'\n'+document.body.innerText.slice(0,3000)));
  await b.close();
})();
