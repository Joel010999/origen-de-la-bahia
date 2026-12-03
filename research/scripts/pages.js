const { chromium } = require('playwright');
const fs=require('fs');
const out='C:/solo/jarry/research/content/'; fs.mkdirSync(out,{recursive:true});
const paths=['/','/habitaciones','/servicios','/promociones','/galeria','/contacto','/promos','/en','/en/habitaciones','/pt','/app/','/terms.php?pos=OrigendelaBahia','/policies.php?pos=OrigendelaBahia','/cookiespolicies.php?pos=OrigendelaBahia'];
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-AR' });
  for (const path of paths) {
    const p = await ctx.newPage();
    try {
      await p.goto('https://www.origendelabahia.com.ar'+path, { waitUntil: 'networkidle', timeout: 60000 });
      await p.waitForTimeout(3000);
      await p.click('button[aria-label="Cerrar popup"]',{timeout:1500}).catch(()=>{});
      const d = await p.evaluate(() => ({
        title: document.title,
        desc: document.querySelector('meta[name=description]')?.content,
        canonical: document.querySelector('link[rel=canonical]')?.href,
        hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l=>l.hreflang+'='+l.href),
        og: [...document.querySelectorAll('meta[property^="og:"]')].map(m=>m.getAttribute('property')+'='+m.content),
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>s.textContent.slice(0,1500)),
        headings: [...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName+': '+h.textContent.trim().slice(0,100)),
        forms: [...document.querySelectorAll('form')].map(f=>[...f.querySelectorAll('input,textarea,select')].map(i=>(i.name||i.placeholder||i.type)).join('|')),
        iframes: [...document.querySelectorAll('iframe')].map(i=>i.src),
        imgs: document.querySelectorAll('img').length,
        links: [...new Set([...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')))],
        text: document.body.innerText
      }));
      const name = path.replace(/[\/?=.]/g,'_') || 'home';
      fs.writeFileSync(out+name+'.json', JSON.stringify(d,null,2));
      await p.screenshot({ path: out+name+'.png', fullPage: true });
      console.log(path, '|', d.title, '|', d.desc, '| canon:', d.canonical, '| hreflang:', d.hreflang.length, '| ld:', d.jsonld.length, '| forms:', JSON.stringify(d.forms), '| iframes:', d.iframes.join(','), '| imgs:', d.imgs);
    } catch(e) { console.log(path, 'ERR', e.message.slice(0,100)); }
    await p.close();
  }
  await b.close();
})();
