// Card positions in the offers row, at the start and after one "next" click. Usage: node offer-geom.mjs <base> [--mobile]
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const p = await b.newPage();
await p.setViewport(process.argv.includes('--mobile') ? { width: 375, height: 812, isMobile: true, hasTouch: true } : { width: 1366, height: 900 });
await p.goto(process.argv[2] + 'index.html', { waitUntil: 'networkidle0' });
const geom = () => p.evaluate(() => {
   const row = document.querySelector('.offer-row');
   const cards = [...row.querySelectorAll('.offer-card')].map((c) => { const r = c.getBoundingClientRect(); return `${Math.round(r.left)},${Math.round(r.top + scrollY)}`; }).join(' ');
   const note = document.querySelector('.offer-photo-note').getBoundingClientRect().top + scrollY;
   return `cards ${cards} | note y ${Math.round(note)}`;
});
console.log('start ', await geom());
await p.click('.slide-arrow-next');
await new Promise((r) => setTimeout(r, 1200));
console.log('next  ', await geom());
await b.close();
