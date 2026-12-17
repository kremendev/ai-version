// Tabs to each offer card link, waits for the scroll to settle, then measures how far the focus ring
// (6px) reaches outside the offers row. Usage: node offer-focus.mjs <base url> [--mobile]
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const p = await b.newPage();
await p.setViewport(process.argv.includes('--mobile') ? { width: 375, height: 812, isMobile: true, hasTouch: true } : { width: 1366, height: 900 });
await p.goto(process.argv[2] + 'index.html', { waitUntil: 'networkidle0' });
for (let i = 0; i < 60; i++) {
   await p.keyboard.press('Tab');
   const inRow = await p.evaluate(() => !!document.activeElement.closest('.offer-row'));
   if (!inRow) continue;
   for (const wait of [40, 1000]) {
      await new Promise((r) => setTimeout(r, wait === 40 ? 40 : 960));
      console.log(await p.evaluate((wait) => {
         const a = document.activeElement, row = a.closest('.offer-row'), r = a.getBoundingClientRect(), rr = row.getBoundingClientRect(), g = 6;
         return `${String(wait).padStart(4)}ms ${a.textContent.trim().slice(0, 24).padEnd(24)} scrollLeft ${Math.round(row.scrollLeft)}  outside: L ${Math.max(0, Math.round(rr.left - (r.left - g)))} R ${Math.max(0, Math.round(r.right + g - rr.right))} T ${Math.max(0, Math.round(rr.top - (r.top - g)))} B ${Math.max(0, Math.round(r.bottom + g - rr.bottom))}`;
      }, wait));
   }
}
await b.close();
