// Before/after screenshots for the old-site follow-up. Usage: node shots-old.mjs <out dir>
import puppeteer from 'puppeteer-core';
const out = process.argv[2];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const desktop = { width: 1366, height: 900 }, phone = { width: 375, height: 812, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
for (const [name, port] of [['before', 4101], ['after', 4100]]) {
   const base = `http://localhost:${port}/highland-wheelhouse/`;
   for (const [vpName, vp] of [['desktop', desktop], ['phone', phone]]) {
      const p = await b.newPage();
      await p.setViewport(vp);
      await p.goto(base + 'index.html', { waitUntil: 'networkidle0' });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } scrollTo(0, 0); });
      await new Promise((r) => setTimeout(r, 500));
      await (await p.$('.prices-section')).screenshot({ path: `${out}/${name}-prices-${vpName}.png` });
      await (await p.$('.visit-card')).screenshot({ path: `${out}/${name}-visit-card-${vpName}.png` });
      await (await p.$('.bento')).screenshot({ path: `${out}/${name}-bento-${vpName}.png` });
      await p.close();
      const q = await b.newPage();
      await q.setViewport(vp);
      await q.goto(base + 'trails/green', { waitUntil: 'networkidle0' });
      await q.screenshot({ path: `${out}/${name}-nested-404-${vpName}.png` });
      await q.close();
   }
}
// After only: skip link focused, Tab onto a dark-section link, contact message
const p = await b.newPage();
await p.setViewport(desktop);
const base = 'http://localhost:4100/highland-wheelhouse/';
await p.goto(base + 'index.html', { waitUntil: 'networkidle0' });
await p.keyboard.press('Tab');
await p.screenshot({ path: `${out}/after-skip-link.png`, clip: { x: 0, y: 0, width: 700, height: 140 } });
await p.keyboard.press('Tab');
await p.screenshot({ path: `${out}/after-focus-header-link.png`, clip: { x: 0, y: 0, width: 1366, height: 140 } });
await p.click('header .open-contact');
await p.type('.contact-form [name="name"]', 'Test Person');
await p.type('.contact-form [name="email"]', 'test@example.com');
await p.type('.contact-form [name="message"]', 'Checking the contact form message.');
await p.click('.contact-form button[type="submit"]');
await new Promise((r) => setTimeout(r, 300));
await (await p.$('.contact-modal')).screenshot({ path: `${out}/after-contact-message.png` });
await b.close();
console.log('shots done');
